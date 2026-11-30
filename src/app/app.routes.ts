
import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Blog } from './Components/blog/blog';
import { NotFound } from './Components/not-found/not-found';



export const routes: Routes = [
    {
        path:'',
        redirectTo:'home',
        pathMatch:'full',
    },
    {
        path:'home',
     component:Home,
title:'home padge'
    },
     {
        path:'about',
     component:About,
title:'about padge'
    },
    {
         path:'blog',
     component:Blog,
title:'blog padge'
    },
    {
         path:'**',
     component:NotFound,
title:'notFound padge'

    }

];
