import { Redirect, useLocalSearchParams } from 'expo-router';
import { readMeetId } from '../../../public/study-together';

export default function MeetingLink() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const meet = readMeetId(id);
  return <Redirect href={meet ? { pathname: '/', params: { meet } } : '/'} />;
}
