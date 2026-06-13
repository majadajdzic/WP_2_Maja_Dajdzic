import { Injectable } from '@angular/core';
import {
  Auth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  authState,
  User
} from '@angular/fire/auth';
import {
  Firestore,
  doc,
  setDoc,
  getDoc
} from '@angular/fire/firestore';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  
  private loggedInSubject = new BehaviorSubject<boolean>(false);
  loggedIn$ = this.loggedInSubject.asObservable();

  
  user$: Observable<User | null>;

  constructor(
    private auth: Auth,
    private firestore: Firestore
  ) {
    this.user$ = authState(this.auth);

    
    this.user$.subscribe(user => {
      if (!user) {
        this.loggedInSubject.next(false);
      }
    });
  }

  
  async login(email: string, password: string) {
    const cred = await signInWithEmailAndPassword(
      this.auth,
      email,
      password
    );

    this.loggedInSubject.next(true);
    return cred;
  }

  
  async register(
    email: string,
    password: string,
    name: string,
    theme: string
  ) {
    const cred = await createUserWithEmailAndPassword(
      this.auth,
      email,
      password
    );

    
    await setDoc(doc(this.firestore, 'users', cred.user.uid), {
      name,
      email,
      theme
    });

    
    await signOut(this.auth);
  }

  
  getCurrentUser() {
    return this.auth.currentUser;
  }

  
  async getUserData(uid: string) {
    const ref = doc(this.firestore, 'users', uid);
    const snap = await getDoc(ref);
    return snap.exists() ? snap.data() : null;
  }

  
  async logout() {
    this.loggedInSubject.next(false);
    await signOut(this.auth);
  }
}
