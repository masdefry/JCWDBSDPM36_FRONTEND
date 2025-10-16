import Card from './_components/Card';
import Link from 'next/link';

export default function IntroPropsPage() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr' }}>
      <Card
        title='Web Development'
        desc='Desc-01'
      />
      <Card
        title='Data Science'
        desc='Desc-02'
      />
      <Card
        title='Digital Marketing'
        desc='Desc-03'
      />
      <Card
        title='Visual Design'
        desc='Desc-04'
      />

      <Link href='/profile'>Go to Profile Page</Link>
    </div>
  );
}
