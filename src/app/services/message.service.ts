import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "src/environments/environment";
import { IApiResponse } from "../interfaces/api-response.interface";
import { IMessageList, IWhatsAppMessage, IEmailMessage } from "../interfaces/message.interface";

@Injectable({ providedIn: "root" })
export class MessageService {
  private url = `${environment.urlAPI}messages`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<IApiResponse<IMessageList>> {
    return this.http.get<IApiResponse<IMessageList>>(this.url);
  }

  getWhatsApp(): Observable<IApiResponse<IWhatsAppMessage[]>> {
    return this.http.get<IApiResponse<IWhatsAppMessage[]>>(`${this.url}/whatsapp`);
  }

  getEmails(): Observable<IApiResponse<IEmailMessage[]>> {
    return this.http.get<IApiResponse<IEmailMessage[]>>(`${this.url}/emails`);
  }

  getQrImage(): Observable<{ qrImage: string | null; status: string; phone: string | null; error?: string }> {
    return this.http.get<{ qrImage: string | null; status: string; phone: string | null; error?: string }>(`${environment.urlAPI}auth/session/qr`);
  }

  getSessionStatus(): Observable<{ status: string; phone: string | null }> {
    return this.http.get<{ status: string; phone: string | null }>(`${environment.urlAPI}auth/session/status`);
  }
}
