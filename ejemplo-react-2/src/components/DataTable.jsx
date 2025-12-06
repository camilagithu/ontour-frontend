import * as XLSX from 'xlsx'
import {saveAs} from 'file-saver'

function DataTable(){
    const rows =[
        {id: 1, nombre: "Producto A", precio: 1200, stock: 20},
        {id: 2, nombre: "Producto B", precio: 1800, stock: 10},
        {id: 3, nombre: "Producto C", precio: 3000, stock: 30},
    ];

    const exportToExcel =()=> {
        const worksheet = XLSX.utils.json_to_sheet(rows);
        const worksheet = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet,"Productos");

        const excelBuffer =XLSX.write(workbook,{bookType: "xlsx",
        type: "array"});
        const data = new Blob ([excelBuffer],{type: "application/octet-stream"});
        saveAs(data,"Productos.xlsx");
        
    };

    (
    <section className='section'>
        <div className='container'>
            <h2 className='mb-4'>Tabla de productos</h2>
            <table className='table table-striped'>
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Nombre</td>
                        <td>Precio</td>
                        <td>Stock</td>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row) => (
                        <tr key={row.id}>
                            <td>{row.id}</td>
                            <td>{row.nombre}</td>
                            <td>{row.precio}</td>
                            <td>{row.stock}</td>

                        </tr>
                    ))}
                </tbody>
            </table>
            <button className='btn btn-success' onClick=
            {exportToExcel}>Exportar a excel </button>
      </div>
    </section>
  );
}
export default DataTable;