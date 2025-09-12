import OnboardingWidget from './OnboardingWidget';

export default async function OnboardingWidgetServer() {
  // Se o OnboardingWidget precisar de dados, você pode buscá-los aqui e
  // passá-los como props: const data = await fetch(...); return <OnboardingWidget data={data} />
  return <OnboardingWidget />;
}
