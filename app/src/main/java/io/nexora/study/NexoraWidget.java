package io.nexora.study;
import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

public class NexoraWidget extends AppWidgetProvider {
    public void onUpdate(Context c,AppWidgetManager m,int[] ids){
        RemoteViews v=new RemoteViews(c.getPackageName(),R.layout.widget_nexora);
        int n=c.getSharedPreferences("ui",0).getInt("count",0);
        v.setTextViewText(R.id.widget_lesson_count,n+(n==1?" note":" notes"));
        for(int id:new int[]{R.id.widget_new_note,R.id.widget_favorites,R.id.widget_root}){
            Intent i=new Intent(c,MainActivity.class).putExtra("page",id==R.id.widget_new_note?"new":id==R.id.widget_favorites?"Saved":"Library");
            v.setOnClickPendingIntent(id,PendingIntent.getActivity(c,id,i,PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT));
        }
        m.updateAppWidget(ids,v);
    }
}
