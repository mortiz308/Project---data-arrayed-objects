let data = [
    {
        homeType: 'Cabin',
        roomCount: '1',
        bathroomCount: '1'
    },
    {
        homeType: 'Ranch',
        roomCount: '3',
        bathroomCount: '2'
    },
    {
        homeType: 'Victorian',
        roomCount: '4',
        bathroomCount: '3'
    },
    {
        homeType: 'Igloo',
        roomCount: '1',
        bathroomCount: '0'
    },
    {
        homeType: 'Bungalow',
        roomCount: '3',
        bathroomCount: '2'
    },
    {
        homeType: 'Cottage',
        roomCount: '2',
        bathroomCount: '2'
    },
]

const info = document.querySelector('#info')
let details = data.map(function(item) {
    return '<div>' + item.homeType + ' ' + 'with ' 
    + item.roomCount + ' room(s)' + ' ' 
    + item.bathroomCount + ' bathroom(s)' + '</div>';
});

info.innerHTML = details.join('\n')