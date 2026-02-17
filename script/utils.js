

    export function yearsActive(begin_date, end_date) {
    const startYear = new Date(begin_date).getFullYear();
    const endYear = end_date
        ? new Date(end_date).getFullYear()
        : new Date().getFullYear();

    return endYear - startYear;
    }

    export function nombreCompleto(member){
        if(member.middle_name == null){
            return `${member.first_name} ${member.last_name}`
        }else{
            return `${member.first_name} ${member.middle_name} ${member.last_name}`
        }
    }

    