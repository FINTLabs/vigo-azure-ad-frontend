import React from 'react';
import FormControl from "@material-ui/core/FormControl";
import InputLabel from "@material-ui/core/InputLabel/InputLabel";
import Select from "@material-ui/core/Select/Select";
import MenuItem from "@material-ui/core/MenuItem";
import Box from "@material-ui/core/Box";
import GetCountyPicture from "./get-county-picture";

const counties = [
    { value: 3, label: 'Oslo' },
    { value: 11, label: 'Rogaland' },
    { value: 15, label: 'Møre og Romsdal' },
    { value: 18, label: 'Nordland' },
    { value: 30, label: 'Viken' },
    { value: 31, label: 'Østfold' },
    { value: 32, label: 'Akershus' },
    { value: 33, label: 'Buskerud' },
    { value: 34, label: 'Innlandet' },
    { value: 39, label: 'Vestfold' },
    { value: 40, label: 'Telemark' },
    { value: 42, label: 'Agder' },
    { value: 46, label: 'Vestland' },
    { value: 50, label: 'Trøndelag' },
    { value: 55, label: 'Troms' },
    { value: 56, label: 'Finnmark' },
];
const CountySelector = (props) => {
    const { classes, county, handleFilterCountyChange } = props;

    const sortArray = (array) => array.slice().sort((a, b) => a.label.localeCompare(b.label));


    const sortedCounties = sortArray(counties);

    return (
        <Box display="flex" width={300} margin="auto" justifyContent="center">
            <FormControl className={classes.formControl}>
                <InputLabel id="counties">Velg fylke</InputLabel>
                <Select
                    labelId="counties"
                    id="county-select"
                    value={county}
                    onChange={(event) => handleFilterCountyChange(event)}
                >
                    {sortedCounties.map((county) => (
                        <MenuItem key={county.value} value={county.value}>
                            <Box ml={1}>{county.label}</Box>
                        </MenuItem>
                    ))}
                </Select>
            </FormControl>
            {county !== 0 && <GetCountyPicture number={county} classes={classes} />}
        </Box>
    );
};

export default CountySelector;
