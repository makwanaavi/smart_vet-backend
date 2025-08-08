const status = 'enabled';

export function log(message: any) {
  if (status === 'enabled') {
    console.log('INFO: ', Date.now(), message);
  }
}

export function error(message: any) {
  if (status === 'enabled') {
    console.log('ERROR: ', Date.now(), message);
  }
}
