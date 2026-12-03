import{card,Cardcontent} from "@/components/ui/card"

function Taskcard({title,description,age})
{
    return(
        <>
        <card>
            <Cardcontent>
                <h3>{title}</h3>
                <p>{description}</p>
                <p>Age: {age}</p>
            </Cardcontent>
        </card>
        </>
    )
}
export default Taskcard