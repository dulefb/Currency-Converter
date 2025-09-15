
export interface User{
    id:number | null,
    name:string | null,
    lastname:string | null,
    email:string | null,
    password:string | null,
    conversions:any,
    created_at:Date | undefined
}