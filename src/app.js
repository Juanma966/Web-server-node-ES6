import {envs} from './config/env.js';
import {startServer} from './server/server.js';
//creamos la funcion de main

const main = () => {
    startServer ({
        port: envs.PORT,
        public_path: envs.PUBLIC_PATH
    })
}

//fucnion asyncrona autoconvocada para ejecutar el servidor

(async() => {
    //llamo a main()
    main()
})();