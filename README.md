# NfBuildFailureReproduction

## How this repository was created
 
```bash
ng new nf-build-failure-reproduction

cd .\nf-build-failure-reproduction\

npm i @angular-architects/native-federation -D

ng g @angular-architects/native-federation:init --project nf-build-failure-reproduction --port 4200 --type dynamic-host
```

## How to reproduce the error

```bash
npm run start
```
