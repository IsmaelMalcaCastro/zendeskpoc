//
//  RNZendeskMessagingModule.m
//  zendeskmsgexpoapp
//
//  Created by Will on 21/08/25.
//

#import <Foundation/Foundation.h>
#import "React/RCTBridgeModule.h"
#import "React/RCTEventEmitter.h"

@interface RCT_EXTERN_MODULE(RNZendeskMessagingModule, RCTEventEmitter);
RCT_EXTERN_METHOD(initMessaging:(NSString *)key)
RCT_EXTERN_METHOD(startMessaging:(NSDictionary *)options)
RCT_EXTERN_METHOD(loginUser:(NSString *)jwt)
RCT_EXTERN_METHOD(logoutUser:())
@end
