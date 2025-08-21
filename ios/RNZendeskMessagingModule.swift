//
//  RNZendeskMessagingModule.swift
//  zendeskmsgexpoapp
//
//  Created by Will on 21/08/25.
//

import Foundation
import ZendeskSDKMessaging
import ZendeskSDK

@objc(RNZendeskMessagingModule)
class RNZendeskMessagingModule: RCTEventEmitter {
  
  @objc
  func initMessaging(_ key:String){
    Zendesk.initialize(withChannelKey: key,
                       messagingFactory: DefaultMessagingFactory()) { result in
            if case let .failure(error) = result {
                print("Messaging did not initialize.\nError: \(error.localizedDescription)")
            }
        }
  }

  @objc
  func loginUser(_ jwt: String) {
    Zendesk.instance?.loginUser(with: jwt) { result in
      switch result {
      case .success(let user):
        print("User logged in: \(user)")
      case .failure(let error):
        print("Failed to login user: \(error.localizedDescription)")
      }
    }
  }
  
  @objc
  func logoutUser() {
    Zendesk.instance?.logoutUser { result in
      switch result {
      case .success:
        print("User logged out successfully.")
      case .failure(let error):
        print("Failed to logout user: \(error.localizedDescription)")
      }
    }
  }
  
  @objc
  func startMessaging(_ options:NSDictionary){
    DispatchQueue.main.async {
      guard let viewController = Zendesk.instance?.messaging?.messagingViewController() else { return }
      let navigationController = UINavigationController(rootViewController: viewController)
      if var topController = UIApplication.shared.keyWindow?.rootViewController {
        while let presentedViewController = topController.presentedViewController {
            topController = presentedViewController
        }
        topController.present(navigationController, animated: true)
      }
    }
  }
  
  @objc
  override static func requiresMainQueueSetup() ->Bool{
    return true;
  }
  
  @objc
  override func constantsToExport() -> [AnyHashable: Any]!{
    return [:];
  }
  
  override func supportedEvents() -> [String]! {
    return ["onCall"]
  }
  
}
