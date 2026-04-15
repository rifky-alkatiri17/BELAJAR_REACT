import { useState } from "react";
import './table.css'


export default function Search() {
    

    return (
        <div id="table">
            <table>
                <thead><tr>
                    <th>No</th> <th>Nama</th> <th>NIP</th> <th>Unit Kerja</th> <th>Jabatan</th>
                </tr></thead>

                <tbody>
                    <tr>
                        <td>1</td>
                        <td>Rifki Alkatiri, S.Kom</td>
                        <td>199105172025051001</td>
                        <td>Badan Kepegawaian, Pendidikan dan Pelatihan Daerah Kota Kupang</td>
                        <td>Penata Kelola Sistem dan Teknologi Informasi</td>
                    </tr>
                </tbody>   
            </table>
        </div>   
    );
}