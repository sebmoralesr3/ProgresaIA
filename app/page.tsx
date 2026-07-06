import { LandingHome } from "@/components/LandingHome";
import { getCurrentUser } from "@/lib/auth";

export default async function HomePage() {
  const user = await getCurrentUser();

  return <LandingHome user={user} />;
}
