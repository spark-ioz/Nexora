package io.nexora.study;
import android.content.*;
import android.database.*;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import java.io.*;

public class Files extends ContentProvider {
    static File file(Context c,String key){
        if(key==null || !key.matches("[a-f0-9-]{36}")) throw new IllegalArgumentException();
        return new File(c.getFilesDir(),key);
    }
    public boolean onCreate(){return true;}
    public String getType(Uri u){return getContext().getSharedPreferences("types",0).getString(u.getLastPathSegment(),"application/octet-stream");}
    public ParcelFileDescriptor openFile(Uri u,String mode)throws FileNotFoundException{
        if(!"r".equals(mode))throw new FileNotFoundException();
        return ParcelFileDescriptor.open(file(getContext(),u.getLastPathSegment()),ParcelFileDescriptor.MODE_READ_ONLY);
    }
    public Cursor query(Uri u,String[] columns,String s,String[] a,String order){
        String k=u.getLastPathSegment();
        File f=file(getContext(),k);
        String name=getContext().getSharedPreferences("names",0).getString(k,"Attachment");
        MatrixCursor m=new MatrixCursor(columns==null?new String[]{"_display_name","_size"}:columns);
        MatrixCursor.RowBuilder r=m.newRow();
        for(String col:m.getColumnNames())r.add("_size".equals(col)?Long.valueOf(f.length()):"_display_name".equals(col)?name:null);
        return m;
    }
    public int delete(Uri u,String s,String[] a){throw new UnsupportedOperationException();}
    public int update(Uri u,ContentValues v,String s,String[] a){throw new UnsupportedOperationException();}
    public Uri insert(Uri u,ContentValues v){throw new UnsupportedOperationException();}
}
