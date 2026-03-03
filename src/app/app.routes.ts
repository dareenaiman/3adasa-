import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { BlogComponent } from './components/blog/blog.component';
import { PostComponent } from './components/post/post.component';
import { UssComponent } from './components/uss/uss.component';

export const routes: Routes = [
    {
        path:'',
        component:HomeComponent,
        title:'عدسة - عالم التصوير - الرئيسية'
    
    },
    {
        path:'blog',
        
        title:'عدسة - عالم التصوير - المدونة',
        children: [
            {
                path: '',
                component: BlogComponent
                ,pathMatch:'full'
            },
            {
                path: ':slug',
                component: PostComponent,
                title: 'عدسة - عالم التصوير - تفاصيل المقال'
            }
        ]
    }
    
    ,{
        path:'uss',
        component:UssComponent,
        title:'عدسة - عالم التصوير - من نحن'
    }
];
