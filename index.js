"use strict";

// Librerías de pulumi
const pulumi = require("@pulumi/pulumi");
const oci = require("@pulumi/oci");

// Previamente de utilizó 'pulumi config set oci:...' para las variables de entorno del stack (con el flag --secret)

// Aunque la mejor práctica a largo plazo es tenerlas dentro de ~/.oci 

// Variable que almacena estas variables en config
const config = new pulumi.Config("oci");

// Extrae el OCID del tenancy
const tenancyId = config.require("tenancyOcid");

// Crea un copmartimiento 'PulumiComparment' dentro de OCI
const myCompartment = new oci.identity.Compartment("new-comparment", {
    name: "PulumiComparment",
    description: "Mi primer bucket desde Pulumi",
    enableDelete: true
});
// Extra el namespace del tenancy
const namespaceDetails = oci.objectstorage.getNamespace({
    compartmentId: tenancyId, 
});
// Se usa .then debido a que namespaceDetails de de tipo Promise. Crea un bucket 'pulumi-bucket'
const myBucket = new oci.objectstorage.Bucket("new-bucket", {
    compartmentId: myCompartment.id,
    namespace: namespaceDetails.then(ns => ns.namespace),
    name: "pulumi-bucket"
});

exports.name = myBucket.name
