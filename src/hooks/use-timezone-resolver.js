export default function useTimezoneResolver(timeZone) {
    const listed = timeZone.split('');
    listed.splice(listed.indexOf('/'), 1, ', ')
    const string = listed.join('');
    return string
} 