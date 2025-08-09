// frontend/src/app/app.routes.ts
import { Routes } from '@angular/router';
import { UserList } from './components/user-list/user-list';
import { UserForm } from './components/user-form/user-form';
import { UserDetail } from './components/user-detail/user-detail';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { path: 'users', component: UserList },
  { path: 'users/new', component: UserForm },
  { path: 'users/:id', component: UserDetail},
  { path: 'users/:id/edit', component: UserForm }
];