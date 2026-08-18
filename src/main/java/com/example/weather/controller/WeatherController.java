package com.example.weather.controller;


    import com.example.weather.service.WeatherService;
import org.springframework.web.bind.annotation.*;
    import org.springframework.web.client.RestTemplate;

@RestController
    @CrossOrigin
    public class WeatherController {

    private final WeatherService service;

    public WeatherController(WeatherService service) {
        this.service = service;
    }

    @GetMapping("/weather")
    public String getWeather(@RequestParam String city) {
        return service.getWeather(city);
    }

    @GetMapping("/forecast")
    public String getForecast(@RequestParam String city) {

        String apiKey = "8b7fe72b799a0b390db4db82bbd7e211";

        String url =
                "https://api.openweathermap.org/data/2.5/forecast?q="
                        + city
                        + "&units=metric&appid="
                        + apiKey;

        RestTemplate restTemplate = new RestTemplate();

        return restTemplate.getForObject(url, String.class);
    }
}

