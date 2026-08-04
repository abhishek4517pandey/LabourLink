import dayjs from 'dayjs';

export const formatMessageTime = (value) => dayjs(value).format('HH:mm');
