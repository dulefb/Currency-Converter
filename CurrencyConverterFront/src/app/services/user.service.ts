import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from '../interfaces/user';
import { environment } from '../../environments/environment.development';
import { MessageBody } from '../interfaces/message-body';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private httpClient: HttpClient){

  }

  signupUser(user:User){
    return this.httpClient.post<MessageBody>(
      environment.api+'auth/signup',
      {
        name:user.name,
        lastname:user.lastname,
        email:user.email,
        password:user.password
      }
    );
  }

  loginUser(user:User){
    return this.httpClient.post<MessageBody>(
      environment.api+'auth/login',
      {
        username:user.email,
        password:user.password
      }
    );
  }

  updateUser(user:User){
    const bearer = sessionStorage.getItem('Bearer') ? sessionStorage.getItem('Bearer') : '';
    const header = new HttpHeaders({
      'Authorization': 'Bearer' + bearer
    });

    return this.httpClient.put<number>(
      environment.api+'user/update',
      user,
      {headers:header}
    );
  }

  deleteUser(userId:number){
    const bearer = sessionStorage.getItem('Bearer') ? sessionStorage.getItem('Bearer') : '';
    const header = new HttpHeaders({
      'Authorization': 'Bearer' + bearer
    });

    return this.httpClient.put<number>(
      environment.api+'user/delete/'+userId,
      {headers:header}
    );
  }

  getUserByEmail(email:string){
    //
  }

  getUserById(id:number){
    //
  }

}
