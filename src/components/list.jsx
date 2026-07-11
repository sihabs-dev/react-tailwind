
const list = ({item}) => {
    return (
        <li><a className="no-underline" href={item.path}>{ item.name}</a></li>
    );
};

export default list;