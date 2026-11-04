// Del 2: Grundtyper

// 1. TypeScript härleder typen (inference). Hovra över variablerna.
const cafe = 'Kaféet';
let guests = 12;
guests = guests + 1;
// TODO: vilken typ har cafe och guests? Varför är cafe inte bara string?
// TODO: försök sätta guests = 'många'. Vad händer?

// 2. Ange typen själv (annotation)
// TODO: skapa let isOpen: boolean = true och let rating: number.
//       Logga rating innan du gett den ett värde. Vad säger TypeScript?

// 3. any stänger av kontrollen
// TODO: skapa let anything: any = 'kaffe' och anropa anything.toFixed(2).
//       Får du något fel? Vad händer när du kör? Vad säger ESLint?

// 4. null och undefined med strict
// TODO: skriv let note: string = null. Vad säger TypeScript?
//       Ändra till let note: string | null = null.

console.log('2.', cafe, guests);

export {};
