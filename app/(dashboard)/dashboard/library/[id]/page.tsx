import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { getReflectionById } from '@/lib/db/queries';
import ReflectionDetail from '@/components/library/ReflectionDetail';
import Link from 'next/link';

export default async function ReflectionDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const reflection = await getReflectionById(user.id, params.id);

  if (!reflection) {
    redirect('/dashboard/library');
  }

  return (
    <div className="bg-[#F8F6F3]">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <ReflectionDetail reflection={reflection} />
      </div>
    </div>
  );
}

