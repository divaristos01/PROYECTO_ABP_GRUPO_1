<?php
    require_once "modelos/MLugares.php";

    class CLugares{
        public $vista;

        // Carpeta (dentro de la raíz del proyecto) donde se guardan las imágenes
        const CARPETA="img/lugares/";
        const TAM_MAX=2097152; // 2 MB por imagen

        public function mostrarInfoLugares(){
            $objMLug=new Lugares;

            $datos=$objMLug->mostrarInfo();

            if($datos===false){
                $this->vista="vistas/mensaje.php";
                return $objMLug->error;
            }
            $this->vista="vistas/vistaLugares.php";
            return $datos;
        }

        public function mostrarAltaLugar(){
            $this->vista="vistas/altaLugar.html";
        }

        public function insertarLugar(){
            $this->vista="vistas/mensaje.php";
            $nombre=trim($_POST["nombre"] ?? "");

            if($nombre==="" || mb_strlen($nombre)>50){
                return "EL NOMBRE ES OBLIGATORIO (máximo 50 caracteres).";
            }

            $subida=$this->guardarArchivos();
            if($subida["error"]!==""){
                return $subida["error"];
            }

            $objMLug=new Lugares;
            if(!$objMLug->altaLugar($nombre, $subida["archivos"])){
                $this->borrarArchivos($subida["archivos"]);
                return $objMLug->error;
            }
            return "EL LUGAR SE HA INTRODUCIDO CORRECTAMENTE (la primera imagen queda activa)";
        }

        public function mostrarModificacionLugar(){
            return $this->cargarModificacion((int)($_GET["idLugar"] ?? 0));
        }

        public function modificarLugar(){
            $idLugar=(int)($_POST["idLugar"] ?? 0);
            $nombre=trim($_POST["nombre"] ?? "");

            if($nombre==="" || mb_strlen($nombre)>50){
                return $this->cargarModificacion($idLugar, "EL NOMBRE ES OBLIGATORIO (máximo 50 caracteres).");
            }

            $objMLug=new Lugares;
            if(!$objMLug->modificarLugar($idLugar, $nombre)){
                return $this->cargarModificacion($idLugar, $objMLug->error);
            }
            return $this->cargarModificacion($idLugar, "EL LUGAR SE HA MODIFICADO CORRECTAMENTE");
        }

        public function eliminarLugar(){
            $objMLug=new Lugares;

            $archivos=$objMLug->eliminarLugar((int)($_GET["idLugar"] ?? 0));
            $this->vista="vistas/mensaje.php";
            if($archivos===false){
                return $objMLug->error;
            }
            $this->borrarArchivos($archivos);
            return "EL LUGAR SE HA ELIMINADO CORRECTAMENTE";
        }

        // ---------- Imágenes del lugar (se gestionan desde la pantalla de modificación) ----------

        public function subirImagenes(){
            $idLugar=(int)($_POST["idLugar"] ?? 0);

            $subida=$this->guardarArchivos();
            if($subida["error"]!==""){
                return $this->cargarModificacion($idLugar, $subida["error"]);
            }

            $objMLug=new Lugares;
            if(!$objMLug->altaImagenes($idLugar, $subida["archivos"])){
                $this->borrarArchivos($subida["archivos"]);
                return $this->cargarModificacion($idLugar, $objMLug->error);
            }
            return $this->cargarModificacion($idLugar, "LAS IMAGENES SE HAN SUBIDO CORRECTAMENTE");
        }

        public function activarImagen(){
            $idLugar=(int)($_GET["idLugar"] ?? 0);
            $objMLug=new Lugares;

            if(!$objMLug->activarImagen($idLugar, (int)($_GET["idImagen"] ?? 0))){
                return $this->cargarModificacion($idLugar, $objMLug->error);
            }
            return $this->cargarModificacion($idLugar, "LA IMAGEN SE HA ACTIVADO CORRECTAMENTE");
        }

        public function eliminarImagen(){
            $idLugar=(int)($_GET["idLugar"] ?? 0);
            $objMLug=new Lugares;

            $archivo=$objMLug->eliminarImagen($idLugar, (int)($_GET["idImagen"] ?? 0));
            if($archivo===false){
                return $this->cargarModificacion($idLugar, $objMLug->error);
            }
            $this->borrarArchivos([$archivo]);
            return $this->cargarModificacion($idLugar, "LA IMAGEN SE HA ELIMINADO CORRECTAMENTE");
        }

        // ---------- Auxiliares ----------

        // Carga la pantalla de modificación con un mensaje opcional
        private function cargarModificacion($idLugar, $mensaje=""){
            $objMLug=new Lugares;

            $datos=$objMLug->mostrarLugar($idLugar);
            if($datos===false){
                $this->vista="vistas/mensaje.php";
                return $objMLug->error;
            }
            $datos["mensaje"]=$mensaje;
            $this->vista="vistas/vistaModLugar.php";
            return $datos;
        }

        private function rutaCarpeta(){
            // php/controladores -> raíz del proyecto
            $ruta=dirname(__DIR__, 2) . "/" . self::CARPETA;
            if(!is_dir($ruta)){
                mkdir($ruta, 0755, true);
            }
            return $ruta;
        }

        private function borrarArchivos($archivos){
            $carpeta=$this->rutaCarpeta();
            foreach($archivos as $archivo){
                $ruta=$carpeta . basename($archivo);
                if(is_file($ruta)){
                    unlink($ruta);
                }
            }
        }

        // Valida y guarda los archivos de $_FILES["imagenes"] (input file multiple).
        // Si alguno falla, borra los ya guardados y devuelve el error.
        private function guardarArchivos(){
            $tipos=["image/png"=>"png", "image/jpeg"=>"jpg", "image/webp"=>"webp"];
            $guardados=[];

            if(!isset($_FILES["imagenes"]) || !is_array($_FILES["imagenes"]["name"])){
                return ["archivos"=>[], "error"=>"NO SE HA RECIBIDO NINGUN ARCHIVO. Comprueba que no superan el tamaño máximo permitido."];
            }

            $f=$_FILES["imagenes"];
            $carpeta=$this->rutaCarpeta();

            for($i=0; $i<count($f["name"]); $i++){
                if($f["error"][$i]===UPLOAD_ERR_NO_FILE){
                    continue;
                }

                $original=$f["name"][$i];
                $error="";

                if($f["error"][$i]!==UPLOAD_ERR_OK){
                    $error="NO SE HA PODIDO SUBIR " . $original . ".";
                }elseif($f["size"][$i]>self::TAM_MAX){
                    $error=$original . " SUPERA EL TAMAÑO MÁXIMO (2 MB).";
                }else{
                    // Se comprueba el contenido real del archivo, no solo la extensión
                    $mime=(new finfo(FILEINFO_MIME_TYPE))->file($f["tmp_name"][$i]);
                    if(!isset($tipos[$mime]) || !getimagesize($f["tmp_name"][$i])){
                        $error=$original . ": FORMATO NO PERMITIDO (solo PNG, JPG o WEBP).";
                    }
                }

                if($error===""){
                    // Nombre generado por el servidor: evita colisiones y nombres peligrosos
                    $archivo="lugar_" . bin2hex(random_bytes(8)) . "." . $tipos[$mime];
                    if(move_uploaded_file($f["tmp_name"][$i], $carpeta . $archivo)){
                        $guardados[]=$archivo;
                    }else{
                        $error="NO SE HA PODIDO GUARDAR " . $original . " EN EL SERVIDOR.";
                    }
                }

                if($error!==""){
                    $this->borrarArchivos($guardados);
                    return ["archivos"=>[], "error"=>$error];
                }
            }

            if(count($guardados)==0){
                return ["archivos"=>[], "error"=>"SELECCIONA AL MENOS UNA IMAGEN."];
            }
            return ["archivos"=>$guardados, "error"=>""];
        }
    }
?>
