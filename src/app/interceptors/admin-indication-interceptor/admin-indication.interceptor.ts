import { HttpInterceptorFn } from '@angular/common/http';

export const adminIndicationInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req);
};
