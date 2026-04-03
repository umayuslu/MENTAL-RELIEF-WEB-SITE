/**
 * MindRelief – basit üyelik ve giriş (localStorage).
 * Gerçek projede sunucu tarafı kimlik doğrulama kullanılmalıdır.
 */
(function () {
  'use strict';

  var STORAGE_KEY = 'mindrelief_users';

  function getUsers() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  }

  function saveUsers(users) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }

  function register(ad, soyad, email, sifre) {
    var users = getUsers();
    var key = email.toLowerCase().trim();
    if (users[key]) {
      return { ok: false, message: 'Bu e-posta adresi zaten kayıtlı.' };
    }
    users[key] = {
      ad: ad,
      soyad: soyad,
      email: key,
      sifre: sifre
    };
    saveUsers(users);
    return { ok: true };
  }

  function login(email, sifre) {
    var users = getUsers();
    var key = email.toLowerCase().trim();
    var user = users[key];
    if (!user || user.sifre !== sifre) {
      return { ok: false, message: 'E-posta veya şifre hatalı.' };
    }
    // Giriş yapan kullanıcıyı sakla (profil vb. için)
    try {
      localStorage.setItem('mindrelief_current', JSON.stringify({
        ad: user.ad,
        soyad: user.soyad,
        email: user.email
      }));
    } catch (e) {}
    return { ok: true };
  }

  function logout() {
    try {
      localStorage.removeItem('mindrelief_current');
    } catch (e) {}
  }

  function getCurrentUser() {
    try {
      var raw = localStorage.getItem('mindrelief_current');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  window.MindReliefAuth = {
    register: register,
    login: login,
    logout: logout,
    getCurrentUser: getCurrentUser
  };
})();
