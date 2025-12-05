import MedicationAssistant from "@/components/medication/MedicationAssistant";
import MedicationList from "@/components/medication/MedicationList";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 md:py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Bienvenue chez PharmaConnect
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Votre pharmacie en ligne, à portée de clic. Trouvez vos médicaments rapidement et facilement.
        </p>
      </section>
      
      <MedicationAssistant />

      <MedicationList />
    </div>
  );
}
