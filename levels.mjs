export const levelOf=y=>y>14.4?4:y>10.6?3:y>6.8?2:1;
export const levelName=n=>n===4?'TERRAZA':'NIVEL '+n;
export const levelCut=n=>[0,4.4,8.2,12,15.8][n];
