import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 1000,
  duration: '10s',
};

export default function () {
  http.get('http://localhost:3000/api/get-single-post/68');
  sleep(1);
}