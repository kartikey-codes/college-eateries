// asd.js
//
// Client-side demo auth helper.
//
// Security fixes:
// - Previously used the non-existent `document.getElementByName` (a typo for
//   `getElementsByName`), which threw a TypeError and left the register/login
//   checks unreachable/broken.
// - Previously stored the *literal strings* "user"/"pass" in localStorage on
//   registration instead of the values the user actually entered. That meant
//   any attacker could always log in with the hardcoded credentials
//   username="user" / password="pass", regardless of what anyone registered
//   with (an authentication bypass).
// - Passwords were stored and compared in plain text in localStorage, which
//   is readable by any script (e.g. an XSS payload) or anyone with access to
//   the browser. Passwords are now hashed (SHA-256) before being stored or
//   compared, so the plain text password is never persisted.

async function hashValue(value) {
    const data = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
}

async function vald() {
    var userEl = document.getElementById('nam');
    var passEl = document.getElementById('pass');
    var confirmPassEl = document.getElementById('conpass');

    var user = userEl ? userEl.value : null;
    var pass = passEl ? passEl.value : null;

    if (confirmPassEl != null) {
        // Registration flow.
        var confirmPass = confirmPassEl.value;

        if (pass !== confirmPass) {
            window.alert("Password and Confirm Password must be same");
            return false;
        }

        localStorage.setItem("username", user);
        localStorage.setItem("password", await hashValue(pass));
    } else {
        // Login flow.
        var storedUser = localStorage.getItem("username");
        var storedPassHash = localStorage.getItem("password");

        if (user !== storedUser || (await hashValue(pass)) !== storedPassHash) {
            window.alert("Username or password is incorrect");
            return false;
        }
    }

    return true;
}
