package in.gramconnect.sync;
import android.app.*;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.content.*;
import android.net.Uri;
import android.widget.Toast;
public final class Main extends Activity {
 WebView web;
 protected void onNewIntent(Intent intent){
  super.onNewIntent(intent);
  Uri u=intent.getData();
  if(u!=null && "gramconnectsync".equals(u.getScheme()) && "auth".equals(u.getHost()) && "/callback".equals(u.getPath())){
   String code=u.getQueryParameter("code");
   if(code!=null && code.matches("[A-Za-z0-9_-]{12,180}"))web.evaluateJavascript("callback('"+code+"')",null);
  }
 }
 public void onCreate(Bundle state){
  super.onCreate(state);
  web=new WebView(this);
  android.widget.FrameLayout root=new android.widget.FrameLayout(this); root.addView(web); root.setBackgroundColor(0xff103d42);setContentView(root);
  root.setOnApplyWindowInsetsListener((v,insets)->{
    v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());return insets;});
  WebSettings s=web.getSettings();
  s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
  s.setAllowFileAccess(false);s.setAllowContentAccess(false);
  web.setWebChromeClient(new WebChromeClient());
  web.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest req){
    Uri u=req.getUrl();String host=u.getHost();
    if("gramconnect.invalid".equals(host))return false;
    if("https".equals(u.getScheme())&&host!=null&&(host.endsWith(".gov.in")||host.endsWith(".nic.in")||host.equals("www.google.com")||host.equals("www.cmchistn.com")||host.equals("your-project-ref.supabase.co"))){
      try{startActivity(new Intent(Intent.ACTION_VIEW,u));}catch(ActivityNotFoundException e){Toast.makeText(Main.this,"Browser unavailable",Toast.LENGTH_SHORT).show();}
    }return true;
   }
  });
  try(java.io.InputStream input=getAssets().open("index.html")){
   java.io.ByteArrayOutputStream buf=new java.io.ByteArrayOutputStream();
   byte[] bytes=new byte[8192];int n;while((n=input.read(bytes))!=-1)buf.write(bytes,0,n);
   web.loadDataWithBaseURL("https://gramconnect.invalid/",buf.toString("UTF-8"),"text/html","UTF-8",null);
  }catch(Exception ex){throw new RuntimeException(ex);}
 }
 public void onBackPressed(){if(web.canGoBack())web.goBack();else super.onBackPressed();}
 public void onDestroy(){web.destroy();super.onDestroy();}
}

