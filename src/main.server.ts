import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server'; 

// On passe bien la variable 'config' qui contient les réglages du serveur
const bootstrap = () => bootstrapApplication(AppComponent, config);

export default bootstrap;