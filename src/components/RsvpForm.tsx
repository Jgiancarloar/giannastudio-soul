
import { eventData } from "../data/eventData";

const RsvpForm = () => {

    const date = new Date(eventData.date.isoDemo);
    
        const month = date.toLocaleDateString("es-ES", { month: "long" });
        const day = date.getDate();

        const message = encodeURIComponent(
            "Hola 😊, confirmo mi asistencia a la boda. ¡Muchas gracias!"
          );
          
          const whatsappUrl =
          "https://wa.me/51956064239?text=Hola%20😊,%20confirmo%20mi%20asistencia%20a%20la%20boda.%0A%0AAdem%C3%A1s,%20me%20gustar%C3%ADa%20recibir%20m%C3%A1s%20informaci%C3%B3n%20sobre%20esta%20invitaci%C3%B3n.%20Gracias.";

    return (
        <section className='flex flex-col items-center px-10 text-center'>
            <p className="font-cinzel font-semibold mb-5 text-2xl text-center uppercase">Confirmación de asistencia</p>
            <p className='mb-5'>
                Agradecemos que confirme su asistencia antes del {day} de <span className='capitalize'>{month}</span>.
            </p>
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-black px-5 py-3 uppercase w-fit"
            >
                Confirmar
            </a>
        </section>
    )
}

export default RsvpForm
