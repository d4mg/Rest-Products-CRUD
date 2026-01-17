interface UpdateWhithOptions {
    name?: string;
    description?:string; 
    price?:number;
}


export class Product {

    // public id: string;
    // public name: string;
    // public description?: string;
    // public price: number;

    constructor(
        public id: string,  
        public name: string,
        public description: string,
        public price: number,
    ){}

    // TODO: updateWith
    updateWith({name, description, price}: UpdateWhithOptions){
        this.name = name ?? this.name;
        this.description = description ?? this.description;
        this.price = price ?? this.price;
    }

}
