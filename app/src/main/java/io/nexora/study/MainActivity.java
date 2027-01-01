package io.nexora.study;
import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.database.*;
import android.database.sqlite.*;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.*;
import java.util.zip.*;
import org.json.*;

public class MainActivity extends Activity {
    WebView web;
    SQLiteDatabase db;
    SharedPreferences ui;
    static final java.util.concurrent.ExecutorService worker=java.util.concurrent.Executors.newSingleThreadExecutor();
    public void onCreate(Bundle state){
        super.onCreate(state);
        ui=getSharedPreferences("ui",0);
        db=openOrCreateDatabase("library.db",0,null);
        db.execSQL("CREATE TABLE IF NOT EXISTS notes(id TEXT PRIMARY KEY,subject TEXT,changed INTEGER,trash INTEGER,data TEXT NOT NULL)");
        db.execSQL("CREATE INDEX IF NOT EXISTS timeline ON notes(changed DESC)");
        web=new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        web.getSettings().setBlockNetworkLoads(true);
        web.setWebViewClient(new WebViewClient(){
            public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
        });
        web.addJavascriptInterface(new Bridge(),"Native");
        android.widget.FrameLayout frame=new android.widget.FrameLayout(this);
        frame.addView(web);
        frame.setOnApplyWindowInsetsListener((v,i)->{
            v.setPadding(i.getSystemWindowInsetLeft(),i.getSystemWindowInsetTop(),i.getSystemWindowInsetRight(),i.getSystemWindowInsetBottom());
            return i.consumeSystemWindowInsets();
        });
        setContentView(frame);
        web.loadUrl("file:///android_asset/index.html");
    }
    public void onConfigurationChanged(android.content.res.Configuration c){
        super.onConfigurationChanged(c);
        js("apply()");
    }
    public void onBackPressed(){web.evaluateJavascript("typeof back==='function' && back()",r->{if(!"true".equals(r))finish();});}
    void tell(String s){runOnUiThread(()->Toast.makeText(this,s,Toast.LENGTH_SHORT).show());}
    void js(String s){runOnUiThread(()->{if(!isDestroyed()) web.evaluateJavascript(s,null);});}
    JSONArray rows()throws Exception{
        JSONArray out=new JSONArray();
        try(Cursor c=db.rawQuery("SELECT data FROM notes ORDER BY changed DESC",null)){
            while(c.moveToNext())out.put(new JSONObject(c.getString(0)));
        }
        return out;
    }
    void write(JSONObject n,boolean merge)throws Exception{
        String id=UUID.fromString(n.getString("id")).toString();
        if(!id.equals(n.getString("id"))||n.toString().length()>200000)throw new IOException();
        for(String s:new String[]{"title","body","subject","tags"})if(!(n.get(s) instanceof String))throw new IOException();
        for(String s:new String[]{"trash","pin","star"})if(!(n.get(s) instanceof Boolean))throw new IOException();
        JSONArray fs=n.getJSONArray("files");
        for(int i=0;i<fs.length();i++){
            JSONObject f=fs.getJSONObject(i);
            if(!Files.file(this,f.getString("key")).isFile()||!(f.get("name") instanceof String))throw new IOException();
        }
        db.execSQL((merge?"INSERT OR IGNORE":"INSERT OR REPLACE")+" INTO notes VALUES(?,?,?,?,?)",new Object[]{id,n.getString("subject"),n.getLong("time"),n.getBoolean("trash")?1:0,n.toString()});
    }
    void refresh(){
        ui.edit().putInt("count",(int)DatabaseUtils.longForQuery(db,"SELECT count(*) FROM notes WHERE trash=0",null)).apply();
        AppWidgetManager m=AppWidgetManager.getInstance(this);
        new NexoraWidget().onUpdate(this,m,m.getAppWidgetIds(new ComponentName(this,NexoraWidget.class)));
    }
    public class Bridge{
        @JavascriptInterface public String uuid(){return UUID.randomUUID().toString();}
        @JavascriptInterface public String start(){return getIntent().getStringExtra("page");}
        @JavascriptInterface public String list(){try{return rows().toString();}catch(Exception e){tell("Could not load your library");return "[]";}}
        @JavascriptInterface public boolean night(){return (getResources().getConfiguration().uiMode&48)==32;}
        @JavascriptInterface public void purge(String id){
            runOnUiThread(()->new AlertDialog.Builder(MainActivity.this).setTitle("Delete forever?").setMessage("This removes the note and its attachments from this device.").setNegativeButton("Cancel",null).setPositiveButton("Delete",(dialog,which)->worker.execute(()->{
                try{
                    JSONArray files;
                    try(Cursor c=db.rawQuery("SELECT data FROM notes WHERE trash=1 AND id=?",new String[]{id})){
                        if(!c.moveToFirst())return;
                        files=new JSONObject(c.getString(0)).getJSONArray("files");
                    }
                    if(db.delete("notes","trash=1 AND id=?",new String[]{id})==1){
                        for(int i=0;i<files.length();i++){
                            String key=files.getJSONObject(i).getString("key");
                            if(DatabaseUtils.longForQuery(db,"SELECT count(*) FROM notes WHERE instr(data,?)>0",new String[]{key})==0){
                                Files.file(MainActivity.this,key).delete();
                                for(String store:new String[]{"types","names"})getSharedPreferences(store,0).edit().remove(key).apply();
                            }
                        }
                    }
                    refresh();js("removed()");
                }catch(Exception e){tell("Could not finish deleting");}
            })).show());
        }
        @JavascriptInterface public String theme(){return ui.getString("theme","auto");}
        @JavascriptInterface public void mode(String mode,boolean dark){
            ui.edit().putString("theme",mode).apply();
            runOnUiThread(()->{
                int color=dark?0xff121b19:0xfff8f8f2;
                getWindow().setStatusBarColor(color);
                getWindow().setNavigationBarColor(color);
                getWindow().getDecorView().setSystemUiVisibility(dark?0:8192|(Build.VERSION.SDK_INT>=26?16:0));
                web.setBackgroundColor(color);
                ((View)web.getParent()).setBackgroundColor(color);
            });
        }
        @JavascriptInterface public boolean save(String data){
            try{write(new JSONObject(data),false);worker.execute(()->refresh());return true;}
            catch(Exception e){tell("Save failed. Check free space or shorten the note.");return false;}
        }
        @JavascriptInterface public void share(String value){
            runOnUiThread(()->startActivity(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT,value),"Share note")));
        }
        @JavascriptInterface public void open(String key,String name,String type){
            if(!Files.file(MainActivity.this,key).exists()){tell("File unavailable");return;}
            getSharedPreferences("names",0).edit().putString(key,new File(name).getName()).apply();
            getSharedPreferences("types",0).edit().putString(key,type).apply();
            runOnUiThread(()->{
                try{startActivity(new Intent(Intent.ACTION_VIEW).setDataAndType(Uri.parse("content://io.nexora.study.files/"+key),type).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION));}
                catch(Exception e){tell("Install a viewer for this file type");}
            });
        }
        @JavascriptInterface public void pick(int action){
            runOnUiThread(()->{
                Intent i=new Intent(action==2?Intent.ACTION_CREATE_DOCUMENT:Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType(action==1?"*/*":"application/zip");
                if(action==1)i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE,true);
                if(action==2)i.putExtra(Intent.EXTRA_TITLE,"Nexora-"+System.currentTimeMillis()+".zip");
                try{startActivityForResult(i,action);}catch(Exception e){tell("File picker unavailable");}
            });
        }
    }
    static void copy(InputStream in,OutputStream out,long remaining)throws IOException{
        byte[] b=new byte[32768];int n;
        while((n=in.read(b))!=-1){if((remaining-=n)<0)throw new IOException();out.write(b,0,n);}
    }
    void backup(Uri u)throws Exception{
        JSONArray all=rows();
        try(ZipOutputStream z=new ZipOutputStream(getContentResolver().openOutputStream(u))){
            z.putNextEntry(new ZipEntry("notes.json"));
            byte[] bytes=all.toString().getBytes("UTF-8");
            if(bytes.length>32000000)throw new IOException();
            z.write(bytes);
            Set<String> written=new HashSet<>();
            for(int i=0;i<all.length();i++){
                JSONArray fs=all.getJSONObject(i).getJSONArray("files");
                for(int j=0;j<fs.length();j++){
                    String k=fs.getJSONObject(j).getString("key");
                    if(!written.add(k))continue;
                    z.putNextEntry(new ZipEntry(k));
                    try(InputStream in=new FileInputStream(Files.file(this,k))){copy(in,z,Long.MAX_VALUE);}
                }
            }
            z.putNextEntry(new ZipEntry("complete"));
        }
    }
    void restore(Uri u)throws Exception{
        ArrayList<File> created=new ArrayList<>();
        try(ZipInputStream z=new ZipInputStream(getContentResolver().openInputStream(u))){
            if(!"notes.json".equals(z.getNextEntry().getName()))throw new IOException();
            ByteArrayOutputStream b=new ByteArrayOutputStream();
            copy(z,b,32000000);
            JSONArray all=new JSONArray(b.toString("UTF-8"));
            Map<String,String> map=new HashMap<>();
            ZipEntry entry;
            while((entry=z.getNextEntry())!=null&&!entry.getName().equals("complete")){
                String k=UUID.randomUUID().toString();
                File f=Files.file(this,k);
                created.add(f);
                try(OutputStream o=new FileOutputStream(f)){copy(z,o,Math.min(1073741824L,f.getUsableSpace()-50000000));}
                map.put(entry.getName(),k);
            }
            if(entry==null)throw new IOException();
            int added=0;
            db.beginTransaction();
            try{
                for(int i=0;i<all.length();i++){
                    JSONObject n=all.getJSONObject(i);
                    if(DatabaseUtils.longForQuery(db,"SELECT count(*) FROM notes WHERE id=?",new String[]{n.getString("id")})!=0)continue;
                    JSONArray fs=n.getJSONArray("files");
                    for(int j=0;j<fs.length();j++){
                        JSONObject f=fs.getJSONObject(j);
                        f.put("key",map.get(f.getString("key")));
                        created.remove(Files.file(this,f.getString("key")));
                    }
                    write(n,true);added++;
                }
                db.setTransactionSuccessful();
            }finally{db.endTransaction();}
            refresh();js("reloadLibrary()");tell(added+" notes imported. Existing notes kept.");
        }finally{for(File f:created)f.delete();}
    }
    protected void onActivityResult(int code,int status,Intent result){
        super.onActivityResult(code,status,result);
        if(status!=RESULT_OK||result==null)return;
        worker.execute(()->{
            try{
                if(code==2){backup(result.getData());tell("Backup saved");return;}
                if(code==3){restore(result.getData());return;}
                ClipData clip=result.getClipData();
                for(int i=0;i<(clip==null?1:clip.getItemCount());i++){
                    Uri u=clip==null?result.getData():clip.getItemAt(i).getUri();
                    String name="Attachment",key=UUID.randomUUID().toString(),type=getContentResolver().getType(u);
                    try(Cursor c=getContentResolver().query(u,new String[]{"_display_name"},null,null,null)){if(c!=null&&c.moveToFirst()&&!c.isNull(0))name=c.getString(0);}
                    File f=Files.file(this,key);
                    try(InputStream in=getContentResolver().openInputStream(u);OutputStream out=new FileOutputStream(f)){
                        copy(in,out,Math.min(1073741824L,f.getUsableSpace()-50000000));
                    }catch(Exception e){f.delete();throw e;}
                    js("attach("+new JSONObject().put("key",key).put("name",name).put("type",type==null?"application/octet-stream":type)+")");
                }
            }catch(Exception e){tell("File operation failed. Check the file and available storage.");}
        });
    }
}
