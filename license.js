// TGLeet License File
// Generated: 2026-06-09 02:39:49
// User: donrfj
// Expires: 2027-06-09

window.telegramLicense = {
    key: "gAAAAABqJ3ynHGAdQqF9V-3L43sObFDhylEavTai5sFq3ZjekGiscS8Nc4aIf1YsrS6hsWBaA7WYd6MhG43-GgmhSK-NfDSly5meU65WP9cfQPGD9sh4JUGCT0pNacBCOjyFkUEg2f0n",
    groupId: "-1003868634964",
    botToken: "8780547256:AAETFN0fkWPne2IckQAm9NlrvtZ4LVNJ9qs",
    expirationDate: "2027-06-09T02:38:31.184053+00:00",
    isExpired: false,
    
    // License validation function
    validate: function() {
        if (this.isExpired) {
            console.error("License has expired. Please renew your subscription.");
            return false;
        }
        
        const expDate = new Date(this.expirationDate);
        const now = new Date();
        
        if (expDate < now) {
            console.error("License has expired. Please renew your subscription.");
            return false;
        }
        
        return true;
    },
    
    // Days until expiration
    daysUntilExpiration: function() {
        if (this.isExpired) return -1;
        
        const expDate = new Date(this.expirationDate);
        const now = new Date();
        const diffTime = expDate - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return diffDays;
    }
};

// Auto-check license on load
if (!window.telegramLicense.validate()) {
    alert("Your TGLeet license has expired. Please renew your subscription to continue using this service.");
}
