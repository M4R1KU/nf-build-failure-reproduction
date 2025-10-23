const { withNativeFederation, share } = require('@angular-architects/native-federation/config');

const singletonWithSecondaries = {
  singleton: true,
  strictVersion: true,
  requiredVersion: 'auto',
  includeSecondaries: true
};

module.exports = withNativeFederation({
  shared: {
    ...share({
      '@angular/core': singletonWithSecondaries,
      '@angular/common': singletonWithSecondaries,
      '@angular/router': singletonWithSecondaries,
      '@angular/forms': singletonWithSecondaries,
      '@angular/animations': singletonWithSecondaries,
      '@angular/platform-browser': singletonWithSecondaries,
      'rxjs': singletonWithSecondaries,
    })
  }
});
