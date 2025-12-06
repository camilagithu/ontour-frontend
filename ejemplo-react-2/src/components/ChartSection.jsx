//ejemplo para hacer graficos

import {bar} from 'React-chartjs-2'
import{Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale} from 'chart.js'

ChartJS.registrer(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);


//esta funcion podria ser con una api que ya me difiniera el json listo (armado)
function ChartSection(){
    const data ={
        labels: ["enero","Feberero","Marzo","Abril","Mayo"]
        datasets:[
            {
                label: "Ventas ($)",
                data: [1200,1900,3000,2500,3200],
                backgroundColor: "rgba(75,192,192,0.5)",
                borderColor: "rgba (75,192,192,1)",
                borderWidth:1
            }
        ]
    };

    const options = {
        responsive: true,
        plugins: {legend:{position: "top"},title:{display: true,
        text: "Ventas Mensuales"}}
    };

    return (
        <section className='section bg-light'>
            <div className='container'>
                <h2 className='mb-4'>Grafico de ventas</h2>
                <Bar data ={data} options={options}/>
            </div>
        </section>
    );
}
export default ChartSection