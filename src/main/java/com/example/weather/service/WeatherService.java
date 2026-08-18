package com.example.weather.service;
import org.springframework.stereotype.Service;
import java.net.*;
import java.io.*;


    @Service
    public class WeatherService {

        private final String API_KEY = "8b7fe72b799a0b390db4db82bbd7e211";

        public String getWeather(String city) {
            try {
                String urlString =
                        "https://api.openweathermap.org/data/2.5/weather?q="
                                + city + "&appid=" + API_KEY + "&units=metric";

                URL url = new URL(urlString);
                HttpURLConnection conn = (HttpURLConnection) url.openConnection();
                conn.setRequestMethod("GET");

                BufferedReader reader =
                        new BufferedReader(new InputStreamReader(conn.getInputStream()));

                StringBuilder response = new StringBuilder();
                String line;

                while ((line = reader.readLine()) != null) {
                    response.append(line);
                }

                reader.close();
                return response.toString();

            } catch (Exception e) {
                return "{\"error\":\"Unable to fetch weather\"}";
            }
        }
    }

