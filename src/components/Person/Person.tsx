
//Detta är en tsx fil vilket innebär att vi kör React med typescript

//Detta används för att typa de inparametrar som skickas in till komponenten. Denna skall
//ligga i samma fil som komponenten
interface PersonProps{
    name:string,
    email:string


}

//Här tar vi emot props värden som typas
const Person = ({name, email}:PersonProps) => {


    //Även värden som skapas inne i en komponent måste ha en datatyp
    const age:number = 31;

    return (<>
                <h3>{name}</h3>
                <p>{email}</p>
                <>{age}</>
    
    
    </>)

}

export default Person;