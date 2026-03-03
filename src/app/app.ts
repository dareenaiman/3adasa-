import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from "./components/home/home.component";
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome'
import { BlogComponent } from './components/blog/blog.component';
import { PostComponent } from './components/post/post.component';
import { UssComponent } from './components/uss/uss.component';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HomeComponent,NavbarComponent,FooterComponent,FontAwesomeModule,BlogComponent,PostComponent,UssComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('3adasa');
}
