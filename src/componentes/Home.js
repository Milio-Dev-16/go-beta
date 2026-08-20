import React from 'react';
import { PowerBIEmbed } from 'powerbi-client-react';
import {models} from 'powerbi-client';
import "./EsHome.css"

function Home() {

  const validar= (localStorage.getItem('token'))

  if (validar!=="null"){
    return (
      <div>
        <PowerBIEmbed
          embedConfig = {{
            type: 'report', // Supported types: report, dashboard, tile, visual, qna, paginated report and create
            id: 'ec668379-e101-4ef1-8d34-f237bee910a6',
            embedUrl: 'https://app.powerbi.com/reportEmbed?reportId=ec668379-e101-4ef1-8d34-f237bee910a6&config=eyJjbHVzdGVyVXJsIjoiaHR0cHM6Ly9XQUJJLVNPVVRILUNFTlRSQUwtVVMtcmVkaXJlY3QuYW5hbHlzaXMud2luZG93cy5uZXQiLCJlbWJlZEZlYXR1cmVzIjp7Im1vZGVybkVtYmVkIjp0cnVlLCJ1c2FnZU1ldHJpY3NWTmV4dCI6dHJ1ZX19',
            accessToken: 'eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiIsIng1dCI6Ii1LSTNROW5OUjdiUm9meG1lWm9YcWJIWkdldyIsImtpZCI6Ii1LSTNROW5OUjdiUm9meG1lWm9YcWJIWkdldyJ9.eyJhdWQiOiJodHRwczovL2FuYWx5c2lzLndpbmRvd3MubmV0L3Bvd2VyYmkvYXBpIiwiaXNzIjoiaHR0cHM6Ly9zdHMud2luZG93cy5uZXQvNDZiYjIyYjgtNGMyYy00MGZmLTgzNjAtN2I2MzM0ODIxMjc5LyIsImlhdCI6MTY4NTk3NzkxMywibmJmIjoxNjg1OTc3OTEzLCJleHAiOjE2ODU5ODI2NjcsImFjY3QiOjAsImFjciI6IjEiLCJhaW8iOiJBVlFBcS84VEFBQUFaSE0vVUZURkcyZ29FMUVhOSt4TThybFNFL3dxYlNwUnJqUklWaTBnZ3djV0RFVEk3ZkVPcTNxYUhlZE5IczdCeStmWXJnVExGby9LMjNMaWJ5OHRSUFI2MjJJZzJtQVRtYS9ySXNWWndUbz0iLCJhbXIiOlsicHdkIiwibWZhIl0sImFwcGlkIjoiODcxYzAxMGYtNWU2MS00ZmIxLTgzYWMtOTg2MTBhN2U5MTEwIiwiYXBwaWRhY3IiOiIwIiwiZmFtaWx5X25hbWUiOiJOYXJ2YWV6IEFjb3N0YSIsImdpdmVuX25hbWUiOiJNYXJpYSIsImlwYWRkciI6IjE2Ni4yMTAuMzIuMTY0IiwibmFtZSI6Ik1hcmlhIEFsZWphbmRyYSBOYXJ2YWV6IEFjb3N0YSIsIm9pZCI6IjA0YjA0MDE2LWViMjAtNDg5OC1hNzMwLWVjYzdmZDAzMWY0NyIsIm9ucHJlbV9zaWQiOiJTLTEtNS0yMS0zMjcxOTQ4NTI2LTYwNjU0NDQ3MS00MDY1MDE4MTcwLTEzODMyIiwicHVpZCI6IjEwMDMzRkZGOEE4RkU2OUEiLCJyaCI6IjAuQVRNQXVDSzdSaXhNXzBDRFlIdGpOSUlTZVFrQUFBQUFBQUFBd0FBQUFBQUFBQUF6QU0wLiIsInNjcCI6InVzZXJfaW1wZXJzb25hdGlvbiIsInNpZ25pbl9zdGF0ZSI6WyJpbmtub3dubnR3ayJdLCJzdWIiOiJJTWhfNnpaRU5qQ1dXMkpSMmpiTWEzQjBHbDRKTVF3NDc1NEQxb0ZCNTZvIiwidGlkIjoiNDZiYjIyYjgtNGMyYy00MGZmLTgzNjAtN2I2MzM0ODIxMjc5IiwidW5pcXVlX25hbWUiOiJJQ004NjMzQUBjbGFyby5jb20uY28iLCJ1cG4iOiJJQ004NjMzQUBjbGFyby5jb20uY28iLCJ1dGkiOiIyX3FFTWxWd2ZFLWp5Wkh3SnhDaEFBIiwidmVyIjoiMS4wIiwid2lkcyI6WyJiNzlmYmY0ZC0zZWY5LTQ2ODktODE0My03NmIxOTRlODU1MDkiXX0.HOJPAOP3V1tr1hBA8Rp_QwDRP3EUydZZ8F-_HA0Fw7Om-7Z6yDdErgbwyrqnJx3HIns-t2LXLTz5THOLTv6uU_lF2f9rICYqaPIjRgpLeHaokqM1iXwSkKGEMfEk74zzk0ivYGzWwEtVg0-k5zaFtUxrLPjmGgecniyXlD-aWJKNmzp-1apRHXhAfJzIk-zMCPcnkMnS82Y4V5ZkVr8EsRdLPYL2Xpdid_ozSdXIQq-jto8c3YZXy7LUY2myFWmBkdTQM40qUYXy0YMS1lwSTOnXmvMjhJgAm7464vLmzoHnauvL67F07v3sdr48WWHB49gwfRB0KLcOTajoMt_ihg',
		        tokenType: models.TokenType.Aad,

            settings: {
              panes: {
                filters: {
                  expanded: false,
                  visible: false
                }
              },
              background: models.BackgroundType.Transparent,
            }
          }}
          eventHandlers = {
            new Map([
              ['loaded', function () {console.log('Report loaded');}],
              ['rendered', function () {console.log('Report rendered');}],
              ['error', function (event) {console.log(event.detail);}],
              ['visualClicked', () => console.log('visual clicked')],
              ['pageChanged', (event) => console.log(event)],
            ])
          }
          cssClassName = { "cont-powerbi" }
          getEmbeddedComponent = { (embeddedReport) => {
            window.report = embeddedReport;
          }}
        />
      </div>
    );
  } else{
    {
      window.location.href = '/GO'
    }
  }
    
}

export default Home;

