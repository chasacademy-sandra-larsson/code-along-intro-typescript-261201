// Del 2: Grundtyper

// 1. TypeScript härleder typen (inference). Hovra över variablerna.
const cafe = 'Kaféet';
let guests = 12;
guests = guests + 1;
// TODO: vilken typ har cafe och guests? Varför är cafe inte bara string?
// TODO: försök sätta guests = 'många'. Vad händer?
//guests = 'många'

// 2. Ange typen själv (annotation)
// TODO: skapa let isOpen: boolean = true och let rating: number.
//       Logga rating innan du gett den ett värde. Vad säger TypeScript?
const isOpen = true;
let rating: number;
if(isOpen) {
    rating =  4.5;
} else {
    rating = 4;
}
console.log(rating);

// 3. any stänger av kontrollen
// TODO: skapa let anything: any = 'kaffe' och anropa anything.toFixed(2).
//       Får du något fel? Vad händer när du kör? Vad säger ESLint?
let anything:number = 102.123123;
anything.toFixed(2);

// 4. null och undefined med strict.
let note: string | null = null; // Type 'null' is not assignable to type 'string'.
console.log(note);
note = "någoting";
console.log(note);


console.log('2.', cafe, guests);
