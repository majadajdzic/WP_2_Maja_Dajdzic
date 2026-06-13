import { Routes } from '@angular/router';

import { Home } from './pages/home/home';
import { Tasks } from './pages/tasks/tasks';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';
import { Auth } from './pages/auth/auth';
import { Lms } from './pages/lms/lms';

import { Profile } from './pages/lms/profile/profile';
import { Fun } from './pages/lms/fun/fun';
import { Trackers } from './pages/lms/trackers/trackers';
import { Statistics } from './pages/lms/statistics/statistics';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'tasks', component: Tasks },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'auth', component: Auth },

  {
    path: 'lms',
    component: Lms,
    children: [

      
      { path: 'profile', component: Profile },

      
      {
        path: 'fun',
        component: Fun,
        children: [
          { path: '', redirectTo: 'bingo', pathMatch: 'full' },
          {
            path: 'bingo',
            loadComponent: () =>
              import('./pages/lms/fun/bingo/bingo').then(m => m.Bingo)
          },
          {
            path: 'quiz',
            loadComponent: () =>
              import('./pages/lms/fun/quiz/quiz').then(m => m.Quiz)
          },
          {
            path: 'whiteboard',
            loadComponent: () =>
              import('./pages/lms/fun/whiteboard/whiteboard').then(m => m.Whiteboard)
          },
          {
            path: 'visual-board',
            loadComponent: () =>
              import('./pages/lms/fun/visual-board/visual-board').then(m => m.VisualBoard)
          },
          {
            path: 'kanban',
            loadComponent: () =>
              import('./pages/lms/fun/kanban/kanban').then(m => m.Kanban)
          }
        ]
      },

      
      { path: 'trackers', component: Trackers },
      { path: 'statistics', component: Statistics },

      
      { path: '', redirectTo: 'profile', pathMatch: 'full' }
    ]
  }
];



