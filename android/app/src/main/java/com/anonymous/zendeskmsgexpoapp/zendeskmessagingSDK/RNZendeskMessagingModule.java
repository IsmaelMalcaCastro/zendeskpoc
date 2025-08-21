package com.anonymous.zendeskmsgexpoapp.zendeskmessagingSDK;

import android.app.Activity;
import android.content.Context;
import android.util.Log;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;

import javax.annotation.Nullable;
import androidx.annotation.NonNull;

import zendesk.android.Zendesk;
import zendesk.messaging.android.DefaultMessagingFactory;
import zendesk.android.ZendeskUser;
import zendesk.android.FailureCallback;
import zendesk.android.SuccessCallback;

public class RNZendeskMessagingModule extends ReactContextBaseJavaModule {

  private ReactContext appContext;
  private static final String TAG = "RNZendeskMessagingModule";

  public RNZendeskMessagingModule(ReactApplicationContext reactContext) {
    super(reactContext);
    appContext = reactContext;
  }

  @Override
  public String getName() {
    return "RNZendeskMessagingModule";
  }

  @ReactMethod
  public void initMessaging(String key) {
    Context context = appContext;
    Zendesk.initialize(
        context,
        key,
        zendesk -> Log.i(TAG, "Zendesk Messaging initialized successfully"),
        error -> Log.e(TAG, "Zendesk Messaging failed to initialize", error),
        new DefaultMessagingFactory());
  }

  @ReactMethod
  public void startMessaging(ReadableMap options) {
    Activity activity = getCurrentActivity();
    if (activity != null) {
      Zendesk.getInstance().getMessaging().showMessaging(activity);
    } else {
      Log.e(TAG, "Cannot start messaging: Activity is null");
    }
  }

  @ReactMethod
  public void loginUser(String jwt) {
    if (jwt == null || jwt.isEmpty()) {
      Log.e(TAG, "JWT is null or empty. Cannot log in user.");
      return;
    }

    Zendesk.getInstance().loginUser(jwt,
        new SuccessCallback<ZendeskUser>() {
          @Override
          public void onSuccess(ZendeskUser user) {
            Log.i(TAG, "User login successful: " + user.getExternalId());
          }
        },
        new FailureCallback<Throwable>() {
          @Override
          public void onFailure(@NonNull Throwable error) {
            Log.e(TAG, "User login failed", error);
          }
        });
  }

  private void sendEvent(ReactContext reactContext,
      String eventName,
      @Nullable WritableMap params) {
    reactContext
        .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter.class)
        .emit(eventName, params);
  }
}
