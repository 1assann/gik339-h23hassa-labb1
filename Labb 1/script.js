// --- Uppgift 2: Variabler och Scope -------------------------------------------------------------------------------------------
console.log("Uppgift 2");

//  TEST FÖRE BLOCKET
// Här testar vi variabler innan de finns.
console.log("Före blocket (var):", testVar); // Funkar (blir undefined pga hoisting)
// console.log(testLet);   // kraschar (ReferenceError)
// console.log(testConst); // kraschar (ReferenceError)

//  I BLOCKET
{
    var testVar = "Bil";
    let testLet = "Tåg";
    const testConst = "Motorcykel";

    // Här inne funkar allt
    console.log("Inuti blocket:", testVar, testLet, testConst);
}

//  TEST EFTER BLOCKET
console.log("Efter blocket (var):", testVar); // Funkar 
// console.log(testLet);   // krascha 
// console.log(testConst); // krascha 

/*
    REFLEKTION UPPGIFT 2

    1. Skillnad på var, let, const i block
    "var" bryr sig inte om blocket, den läcker ut och syns överallt.
    "let" och "const" är instängda i blocket och försvinner när klamrarna } tar slut.

    2. Placeringen av console.log
    - Före blocket: "var" finns men är tom (undefined). "let" och "const" finns inte alls.
    - I blocket: Alla tre fungerar.
    - Efter blocket: Bara "var" finns kvar. De andra två är borta.
*/



// ------------ Uppgift 3: Jämförelser och specialvärdennn -----------------------------------------------------------------------------------------------------------------------
console.log("\nUppgift 3");

// Jämförelse med == (lös typkontroll)
console.log("'3' == 3:", '3' == 3);

// Jämförelse med === (strikt typkontroll)
console.log("'3' === 3:", '3' === 3);

// Kontroll av specialvärden NaN, null och undefined
console.log("NaN === NaN:", NaN === NaN);
console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);

// Användning av ternary operator för att se om undefined räknas som sant eller falskt
let testUndefined = undefined ? "Truthy" : "Falsy";
console.log("Är undefined truthy eller falsy?:", testUndefined);

/*
    REFLEKTION UPPGIFT 3

    1. Skillnaden på == och ===
    Med två likamedtecken (==) försöker koden vara snäll och göra om typerna så de
    passar ihop. Därför räknas texten "3" som samma sak som siffran 3.
    Med tre likamedtecken (===) är koden hårdare. Då måste det vara exakt samma typ.
    Text och siffra räknas då som olika.

    2. När ett värde står ensamt
    Om ett värde står ensamt, till exempel i en ifsats eller ternary operator, måste
    datorn gissa om det är sant eller falskt. Tomma saker som undefined räknas alltid
    som falskt.

    3. Förklaring av orden
    - NaN: Betyder "Not a Number". Det dyker upp om man försöker räkna matte med text
      som inte går att göra till siffror.
    - undefined: Betyder att variabeln finns, men den är tom just nu. Den har inte
      fått något värde än.
    - null: Betyder "ingenting". Det används när man medvetet vill visa att här är
      det tomt.
*/


// Uppgift 4: Funktioner ---------------------------------------------------------------
console.log("\nUppgift 4");

const greet = (name) => {
    
    console.log("Inuti funktionen är namnet :", name); 
    return "Hej " + name;
};

console.log("Resultat av funktionen:", greet("Hassan"));

let name = "Stina";

console.log("Global variabel name:", name);

/*
    REFLEKTION UPPGIFT 4

    1. Varför arrow function?
    Jag valde arrow function för att det är ett modernt och kort sätt att skriva kod tycker jag.
    
    2. Ordningen (Hoisting)
    Eftersom jag använder en arrow function måste jag skapa den innan jag kan anropa
    den. Hade jag använt en vanlig "function greet()" hade jag kunnat lägga anropet
    var som helst.

    3. Krockar namnen?
    Nej. Variabeln "name" som ligger utanför funktionen krockar inte med parametern
    "name" som ligger inuti. Funktionen är ett eget stängt block (scope), så det som
    händer där inne påverkar inte variabeln utanför. 

    4. Begreppen
    - Parameter: Namnet jag väljer i parentesen när jag skapar funktionen (här: name).
    - Argument: Det värde jag skickar in när jag kör funktionen (här: "Hassan").
    - Variabel: En behållare för data som jag skapar med let/const (här: let name = "Stina").
*/