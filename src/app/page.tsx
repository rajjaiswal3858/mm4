import MainFooter from '@/components/layout/MainFooter';
import Admission from '@/components/home/Admission';
import Connection from '@/components/home/Connection';
import Objects from '@/components/home/Objects';
import People from '@/components/home/People';
import Places from '@/components/home/Places';
import PlacesAfter from '@/components/home/PlacesAfter';
import Updates from '@/components/home/Updates';
import Welcome from '@/components/home/Welcome';
import WingConsole from '@/components/home/WingConsole';

// Home page (pages/index.vue, scope data-v-a76684eb). Child sections are single-root components, so
// they also carry the page scope id.
const P = 'data-v-a76684eb';

export default function Home() {
  return (
    <main className="page home-page" {...{ [P]: '' }}>
      <Welcome scope={P} />
      <Places scope={P} />
      <PlacesAfter scope={P} />
      <Objects scope={P} />
      <Connection />
      <WingConsole />
      <Updates scope={P} />
      <People scope={P} />
      <Admission scope={P} />
      <MainFooter id="index" home scope={P} />
    </main>
  );
}
