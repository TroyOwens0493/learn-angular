import { Service } from '@angular/core';
import { HousingLocationInfo } from './housinglocation';

@Service()
export class HousingService {
    url = 'http://localhost:3000/locations';

    /** Fetches all housing locations from the JSON server. */
    async getAllHousingLocations(): Promise<HousingLocationInfo[]> {
        const data = await fetch(this.url);
        return (await data.json()) ?? [];
    }

    /** Fetches a single housing location by id from the JSON server. */
    async getHousingLocationById(id: number): Promise<HousingLocationInfo | undefined> {
        const data = await fetch(`${this.url}/${id}`);
        const locationJson = await data.json();
        return locationJson ?? {};
    }

    /** Logs the application details submitted from the housing form. */
    submitApplication(firstName: string, lastName: string, email: string) {
        console.log(
            `Homes application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}.`,
        );
    }
}
