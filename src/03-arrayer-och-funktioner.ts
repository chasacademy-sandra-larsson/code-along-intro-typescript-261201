// Del 3: Arrayer och funktioner

// 1. Arrayer
const prices = [39, 49, 29];
// TODO: hovra över prices. Försök prices.push('gratis'). Vad händer?
// TODO: skapa en tom array const names: string[] = [] och lägg till två namn.
prices.push(31)

const names:string[] =  [];
names.push("sandra")


// 2. Parametrar och returtyp
// TODO: skriv const sum = (numbers: number[]): number => ... med reduce.
//       Ta bort : number efter parentesen. Vet TypeScript fortfarande returtypen?

 function sum(numbers:number[]):number {
    return numbers.reduce((total, item) => total + item, 0);
 }
console.log("sum", sum([1,2,3,5,6]));

// 3. Valfria parametrar och standardvärden
// TODO: skriv const greet = (name: string, greeting?: string) => ...
//       Vilken typ har greeting inuti funktionen? Hovra.
// TODO: skriv om med ett standardvärde: greeting = 'Hej'.


function greetOptional(name:string, greeting?: string) {
    
    if(greeting) {
        console.log(`${greeting} ${name}`);
    } else {
        console.log(`${name}`);
    }
}

greetOptional("Sandra", "Bueno diaz");

// 4. void: en funktion som inte returnerar något
// TODO: skriv const logPrice = (price: number): void => { console.log(price); }

const logPrice = (price: number):void  => { console.log(price); }
console.log(logPrice);

console.log('3.', prices);
