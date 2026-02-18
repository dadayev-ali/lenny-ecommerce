import { NextResponse } from 'next/server';
import { getProfileFromMiddle } from '@/actions/auth';
import { createPublicUser, getPublicUserId } from '@/actions/PublicUser';

const cookieLifetime = 7 * 24 * 60 * 60 * 1000;

export async function middleware(request) {
  const AccessToken = request.cookies.get('JWTToken')?.value;
  const userId = request.cookies.get('userId')?.value;

  const response = NextResponse.next();

  if (AccessToken === undefined) {
    const resp = await getPublicUserId(userId);
    if (resp.errorMessage) {
      const publicUser = await createPublicUser();
      if (!publicUser.errorMessage) {
        response.cookies.set({
          name: 'userId',
          value: publicUser.data.id,
          httpOnly: true,
          path: '/',
          expires: new Date().getTime() + cookieLifetime,
        });
      }
    }
  } else {
    const resp = await getProfileFromMiddle(AccessToken);
    if (resp.isAuth === false) {
      response.cookies.delete('JWTToken');
      const resp = await getPublicUserId(userId);
      if (resp.errorMessage) {
        const publicUser = await createPublicUser();
        if (!publicUser.errorMessage) {
          response.cookies.set({
            name: 'userId',
            value: publicUser.data.id,
            httpOnly: true,
            path: '/',
            expires: new Date().getTime() + cookieLifetime,
          });
        }
      }
    }
  }

  return response;
}
