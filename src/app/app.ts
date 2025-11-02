import { Component } from '@angular/core';
import { HeaderComponent } from "./components/header/header";
import { HeroComponent } from "./components/hero/hero";
import { TabsComponent } from "./components/tabs/tabs";

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
  imports: [HeaderComponent, HeroComponent, TabsComponent]
})
export class App {
  title = 'portfolio-app';
}
