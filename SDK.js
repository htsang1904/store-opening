// Version: 0.0.1  

var isCimiReady = false;
window.addEventListener("flutterInAppWebViewPlatformReady", function (event) {
    isCimiReady = true;
});

const $cimiSDK = {
    emit(name, ...args) {
        // console.log('called', name, ...args)
        if (isCimiReady) {
            return window.flutter_inappwebview.callHandler(name, ...args);
        }
    },
    on(eventName, data) {
        let event
        switch (eventName) {
            case 'userInfo':
                event = new CustomEvent('userInfo', {
                    detail: data
                });
                break;
            case 'appVersion':
                event = new CustomEvent('appVersion', {
                    detail: data
                });
                break;
        }
        if (event) {
            window.dispatchEvent(event);
        }
    },
    openDeepLink(uri) {
        this.emit('openDeepLink', {
            uri
        });
    },
    getUserInfo() {
        this.emit('getUserInfo');
    },
    getAppVersion() {
        this.emit('getAppVersion');
    },
    setScreenBrightness() {
        this.emit('setScreenBrightness');
    },
    resetScreenBrightness() {
        this.emit('resetScreenBrightness');
    },
    openLoginModal() {
        this.emit('openLoginModal');
    }
}

export default {
    install() {
        if (!window.$cimiSDK) {
            window.$cimiSDK = $cimiSDK
        }
    }
}