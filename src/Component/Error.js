import { useRouteError} from 'react-router-dom';
function Error()
{
     const err = useRouteError();
     console.log(err);
     return(
          <>
          <h1>{err.status} : {err.statusText}</h1>
          <h2>{err.data}</h2>
          {/* <img src='https://miro.medium.com/v2/resize:fit:1400/1*MXyMqcEJ6Se0SCWcYCKZTQ.jpeg' /> */}
          </>
     )
}
export default Error;